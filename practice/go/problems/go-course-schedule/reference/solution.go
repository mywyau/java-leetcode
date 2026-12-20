package exercise

func canFinish(numCourses int, prerequisites [][]int) bool {
	dependants := make([][]int, numCourses)
	remaining := make([]int, numCourses)
	for _, pair := range prerequisites {
		course, prerequisite := pair[0], pair[1]
		dependants[prerequisite] = append(dependants[prerequisite], course)
		remaining[course]++
	}

	var ready []int
	for course, count := range remaining {
		if count == 0 {
			ready = append(ready, course)
		}
	}
	for front := 0; front < len(ready); front++ {
		for _, course := range dependants[ready[front]] {
			remaining[course]--
			if remaining[course] == 0 {
				ready = append(ready, course)
			}
		}
	}
	return len(ready) == numCourses
}

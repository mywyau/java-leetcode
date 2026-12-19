case class Reservation(venue: String, available: Int)

object Solution {
  def reserve(venueId: String, names: Map[String, String], seatsLeft: Map[String, Int]): Option[Reservation] =
    for {
      name <- names.get(venueId)
      available <- seatsLeft.get(venueId)
      if available > 0
    } yield Reservation(name, available)
}

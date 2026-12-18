class ProfileNotFoundException extends RuntimeException {
    ProfileNotFoundException(String userId) {
        super(userId);
    }
}

interface ProfileStore {
    String lookup(String userId);
}

class Solution {
    public String displayName(ProfileStore store, String userId) {
        throw new UnsupportedOperationException("Write your solution here");
    }
}

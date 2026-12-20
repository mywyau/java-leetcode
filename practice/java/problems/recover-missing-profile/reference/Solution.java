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
        try {
            return store.lookup(userId);
        } catch (ProfileNotFoundException error) {
            return "Guest";
        }
    }
}

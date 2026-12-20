class ProfileNotFoundException(userId: String) extends RuntimeException(userId)

trait ProfileStore {
  def lookup(userId: String): String
}

class Solution {
  def displayName(store: ProfileStore, userId: String): String = {
    try store.lookup(userId)
    catch { case _: ProfileNotFoundException => "Guest" }
  }
}

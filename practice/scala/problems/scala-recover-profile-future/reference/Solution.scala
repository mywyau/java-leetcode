import scala.concurrent.{ExecutionContext, Future}

final case class MissingProfile(id: String) extends RuntimeException(id)

object Solution {
  def displayName(profile: Future[String], fallback: () => Future[String])
      (using ExecutionContext): Future[String] =
    profile.recoverWith { case _: MissingProfile => fallback() }
}

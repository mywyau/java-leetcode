enum SensorEvent {
  case Measurement(device: String, value: Int)
  case Status(device: String, online: Boolean)
}

object Solution {
  def highReadings(events: List[SensorEvent], limit: Int): List[String] =
    events.collect { case SensorEvent.Measurement(device, value) if value >= limit => device }
}

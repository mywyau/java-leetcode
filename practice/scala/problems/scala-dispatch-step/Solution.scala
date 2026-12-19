enum DeliveryState {
  case AwaitingDispatch
  case InTransit(trackingCode: String)
  case Delivered
  case Returned(reason: String)
}

object Solution {
  def nextStep(state: DeliveryState): String = ???
}

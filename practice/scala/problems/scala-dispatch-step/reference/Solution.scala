enum DeliveryState {
  case AwaitingDispatch
  case InTransit(trackingCode: String)
  case Delivered
  case Returned(reason: String)
}

object Solution {
  def nextStep(state: DeliveryState): String = state match {
    case DeliveryState.AwaitingDispatch => "Pack order"
    case DeliveryState.InTransit(code) => s"Track $code"
    case DeliveryState.Delivered => "No action"
    case DeliveryState.Returned(reason) => s"Review $reason"
  }
}

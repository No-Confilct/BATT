package ssafy.batt.api.controller.token.response;


public record IdentifierResponse(
    Long memberId,
    Integer coinBalance
) {

  public static IdentifierResponse of(Long memberId, Integer coinBalance) {
    return new IdentifierResponse(memberId, coinBalance);
  }
}
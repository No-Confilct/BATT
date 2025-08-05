package ssafy.batt.api.controller.performance.response;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.Map;
import java.util.stream.Collectors;
import ssafy.batt.domain.seat.Grade;

@JsonInclude(JsonInclude.Include.NON_NULL)
public record PriceInfo(@JsonIgnore Map<String, Integer> prices) {

  public static PriceInfo from(Map<Grade, Integer> priceMap) {
    Map<String, Integer> stringMap = priceMap.entrySet().stream()
        .collect(Collectors.toMap(
            entry -> entry.getKey().name(),
            Map.Entry::getValue
        ));
    return new PriceInfo(stringMap);
  }

  @JsonProperty("VIP")
  public Integer getVip() { return prices.get("VIP"); }
  @JsonProperty("R")
  public Integer getR() { return prices.get("R"); }
  @JsonProperty("S")
  public Integer getS() { return prices.get("S"); }
  @JsonProperty("A")
  public Integer getA() { return prices.get("A"); }
  @JsonProperty("B")
  public Integer getB() { return prices.get("B"); }
}
package ssafy.batt.api.controller.token;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import ssafy.batt.api.controller.token.response.IdentifierResponse;
import ssafy.batt.api.service.token.TokenService;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/token")
public class TokenController {

  private final TokenService tokenService;

  @PostMapping("/reissue")
  public ResponseEntity<IdentifierResponse> reissueAccessToken(
      HttpServletRequest request,
      HttpServletResponse response
  ) {
    IdentifierResponse identifierResponse = tokenService.reissueToken(request, response);
    return ResponseEntity.ok().body(identifierResponse);
  }
}
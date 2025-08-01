package ssafy.batt.api.service.auth;

import static lombok.AccessLevel.PRIVATE;

import java.util.Collection;
import java.util.Map;
import lombok.AllArgsConstructor;
import lombok.Getter;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.oauth2.core.oidc.OidcIdToken;
import org.springframework.security.oauth2.core.oidc.OidcUserInfo;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import ssafy.batt.api.service.auth.info.KakaoUserInfo;

@Getter
@AllArgsConstructor(access = PRIVATE)
public class CustomOidcUser implements OidcUser {

  private final OidcUser oidcUser;
  private final KakaoUserInfo info;

  public static CustomOidcUser from(OidcUser oidcUser, KakaoUserInfo info) {
    return new CustomOidcUser(oidcUser, info);
  }

  @Override
  public String getName() {
    return oidcUser.getName();
  }

  @Override
  public OidcIdToken getIdToken() {
    return oidcUser.getIdToken();
  }

  @Override
  public OidcUserInfo getUserInfo() {
    return oidcUser.getUserInfo();
  }

  @Override
  public Map<String, Object> getClaims() {
    return oidcUser.getClaims();
  }

  @Override
  public Map<String, Object> getAttributes() {
    return oidcUser.getAttributes();
  }

  @Override
  public Collection<? extends GrantedAuthority> getAuthorities() {
    return oidcUser.getAuthorities();
  }
}
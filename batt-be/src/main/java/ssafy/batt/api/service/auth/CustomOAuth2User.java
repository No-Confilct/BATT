package ssafy.batt.api.service.auth;

import static lombok.AccessLevel.PRIVATE;

import java.util.Collection;
import java.util.Map;
import lombok.AllArgsConstructor;
import lombok.Getter;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.oauth2.core.user.OAuth2User;
import ssafy.batt.api.service.auth.info.NaverUserInfo;

@Getter
@AllArgsConstructor(access = PRIVATE)
public class CustomOAuth2User implements OAuth2User {

  private final OAuth2User oAuth2User;
  private final NaverUserInfo info;

  public static CustomOAuth2User from(OAuth2User oidcUser, NaverUserInfo info) {
    return new CustomOAuth2User(oidcUser, info);
  }

  @Override
  public String getName() {
    return oAuth2User.getName();
  }

  @Override
  public Map<String, Object> getAttributes() {
    return oAuth2User.getAttributes();
  }

  @Override
  public Collection<? extends GrantedAuthority> getAuthorities() {
    return oAuth2User.getAuthorities();
  }
}
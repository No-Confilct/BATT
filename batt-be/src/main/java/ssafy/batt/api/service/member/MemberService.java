package ssafy.batt.api.service.member;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import ssafy.batt.api.service.auth.info.SocialUserInfo;
import ssafy.batt.domain.member.Member;
import ssafy.batt.domain.member.MemberRepository;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class MemberService {

  private final MemberRepository memberRepository;

  @Transactional
  public Member registerMember(SocialUserInfo userInfo) {
    if (memberRepository.existsMemberByEmail(userInfo.getEmail())) {
      return memberRepository.findByEmail(userInfo.getEmail());
    }
    return memberRepository.save(Member.from(userInfo));
  }
}
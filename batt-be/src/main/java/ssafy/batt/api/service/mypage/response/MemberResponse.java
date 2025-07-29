package ssafy.batt.api.service.mypage.response;

import static lombok.AccessLevel.PRIVATE;

import com.fasterxml.jackson.annotation.JsonFormat;
import java.time.LocalDate;
import lombok.AllArgsConstructor;
import lombok.Getter;
import ssafy.batt.domain.member.Member;
import ssafy.batt.domain.member.Sex;

@Getter
@AllArgsConstructor(access = PRIVATE)
public class MemberResponse {

  private final Long id;

  private final String name;

  private final Sex sex;

  @JsonFormat(pattern = "yyyy-MM-dd")
  private final LocalDate birth;

  private final String email;

  private final String phoneNumber;

  public static MemberResponse from(Member member) {
    return new MemberResponse(
        member.getId(),
        member.getName(),
        member.getSex(),
        member.getBirth(),
        member.getEmail(),
        member.getPhoneNumber()
    );
  }
}
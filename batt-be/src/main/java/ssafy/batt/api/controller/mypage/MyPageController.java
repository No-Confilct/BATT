package ssafy.batt.api.controller.mypage;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import ssafy.batt.api.service.mypage.MyPageService;
import ssafy.batt.api.service.mypage.response.MemberResponse;


@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/members")
public class MyPageController {

  private final MyPageService mypageService;

  @GetMapping
  public ResponseEntity<MemberResponse> getMyPageInfo(
      @RequestParam Long memberId
  ) {
    MemberResponse memberResponse = mypageService.getMyPageInfo(memberId);
    return ResponseEntity.ok().body(memberResponse);
  }
}
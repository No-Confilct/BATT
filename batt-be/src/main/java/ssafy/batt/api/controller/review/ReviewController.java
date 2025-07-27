package ssafy.batt.api.controller.review;

import static org.springframework.http.HttpStatus.OK;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import ssafy.batt.api.controller.review.response.MemberReviewPageResponse;
import ssafy.batt.api.service.review.ReviewService;

@Slf4j
@RestController
@RequiredArgsConstructor
public class ReviewController {

  private final ReviewService reviewService;

  @GetMapping(value = "/api/v1/reviews", params = "memberId")
  public ResponseEntity<MemberReviewPageResponse> getMyPageReviewsBy(
      @RequestParam("memberId") Long memberId,
      Pageable pageable
  ) {
    MemberReviewPageResponse memberReviewPageResponse = reviewService.getMyPageReviewsBy(memberId, pageable);
    return ResponseEntity.status(OK).body(memberReviewPageResponse);
  }
}

package ssafy.batt.api.service.review;

import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import ssafy.batt.api.controller.review.response.MemberReviewPageResponse;
import ssafy.batt.api.controller.review.response.ReviewResponse;
import ssafy.batt.domain.booking.BookingRepository;
import ssafy.batt.domain.member.MemberRepository;
import ssafy.batt.domain.review.ReviewRepository;


@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ReviewService {

  private final ReviewRepository reviewRepository;
  private final MemberRepository memberRepository;
  private final BookingRepository bookingRepository;

  public MemberReviewPageResponse getMyPageReviewsBy(Long memberId, Pageable pageable) {
    Page<ReviewResponse> reviewResponses = reviewRepository.getMyPageReviewsBy(memberId, pageable);
    return MemberReviewPageResponse.from(reviewResponses);
  }
}
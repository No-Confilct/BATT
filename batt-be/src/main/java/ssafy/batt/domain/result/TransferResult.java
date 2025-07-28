package ssafy.batt.domain.result;

import static jakarta.persistence.EnumType.STRING;
import static jakarta.persistence.GenerationType.IDENTITY;
import static ssafy.batt.domain.result.Status.COMPLETED;

import jakarta.persistence.Entity;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import ssafy.batt.domain.BaseEntity;
import ssafy.batt.domain.member.Member;
import ssafy.batt.domain.transfer.Transfer;

@Entity
@Getter
@Table(name = "transfer_result")
public class TransferResult extends BaseEntity {

  @Id
  @GeneratedValue(strategy = IDENTITY)
  private Long id;

  @OneToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "transfer_auction_id", nullable = false)
  private Transfer transferAuction;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "winner_id", nullable = false)
  private Member winner;

  private Integer winningBidAmount;

  private Integer sellerRewardCoin;

  @Enumerated(STRING)
  private Status status = COMPLETED;

}

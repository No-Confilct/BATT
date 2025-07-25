package ssafy.batt.domain.deposit;

import static jakarta.persistence.EnumType.STRING;
import static jakarta.persistence.GenerationType.IDENTITY;

import jakarta.persistence.Entity;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.time.LocalDateTime;
import lombok.Getter;
import ssafy.batt.domain.BaseEntity;
import ssafy.batt.domain.member.Member;
import ssafy.batt.domain.transfer.Transfer;

@Entity
@Getter
@Table(name = "deposit")
public class Deposit extends BaseEntity {

  @Id
  @GeneratedValue(strategy = IDENTITY)
  private Long id;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "user_id", nullable = false)
  private Member member;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "transfer_auction_id", nullable = false)
  private Transfer transferAuction;

  private Integer depositAmount;

  @Enumerated(STRING)
  private Status status = Status.DEPOSITED;

  private LocalDateTime refundDate;

  public enum Status {
    DEPOSITED, REFUNDED, USED
  }
}

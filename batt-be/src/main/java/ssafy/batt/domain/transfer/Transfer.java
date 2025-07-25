package ssafy.batt.domain.transfer;

import static jakarta.persistence.EnumType.STRING;
import static jakarta.persistence.GenerationType.IDENTITY;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import lombok.Getter;
import ssafy.batt.domain.BaseEntity;
import ssafy.batt.domain.bid.Bid;
import ssafy.batt.domain.booking.Booking;
import ssafy.batt.domain.deposit.Deposit;
import ssafy.batt.domain.member.Member;
import ssafy.batt.domain.result.TransferResult;

@Entity
@Getter
@Table(name = "transfer")
public class Transfer extends BaseEntity {

  @Id
  @GeneratedValue(strategy = IDENTITY)
  private Long id;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "booking_id", nullable = false)
  private Booking booking;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "seller_id", nullable = false)
  private Member seller;

  private Integer currentHighestBid;

  private LocalDateTime auctionStartDate;

  private LocalDateTime auctionEndDate;

  @Enumerated(STRING)
  private Status status = Status.ACTIVE;

  @OneToMany(mappedBy = "transferAuction", cascade = CascadeType.ALL)
  private List<Bid> bids = new ArrayList<>();

  @OneToMany(mappedBy = "transferAuction", cascade = CascadeType.ALL)
  private List<Deposit> deposits = new ArrayList<>();

  @OneToOne(mappedBy = "transferAuction", cascade = CascadeType.ALL)
  private TransferResult transferResult;

}

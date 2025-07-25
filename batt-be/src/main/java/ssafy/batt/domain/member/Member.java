package ssafy.batt.domain.member;

import static jakarta.persistence.EnumType.STRING;
import static jakarta.persistence.GenerationType.IDENTITY;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import lombok.Getter;
import ssafy.batt.domain.BaseEntity;
import ssafy.batt.domain.bid.Bid;
import ssafy.batt.domain.booking.Booking;
import ssafy.batt.domain.coin.Coin;
import ssafy.batt.domain.deposit.Deposit;
import ssafy.batt.domain.review.Review;
import ssafy.batt.domain.transfer.Transfer;


@Entity
@Getter
@Table(name = "member")
public class Member extends BaseEntity {

  @Id
  @GeneratedValue(strategy = IDENTITY)
  private Long id;

  @Column(unique = true, nullable = false)
  private String email;

  @Column(nullable = false)
  private String name;

  @Enumerated(STRING)
  private Sex sex;

  private LocalDate birth;

  private String phoneNumber;

  @Enumerated(STRING)
  private ProviderType providerType;

  private String providerId;

  private Integer coinBalance = 0;

  private Integer availableCoin = 0;

  private Boolean isActive = true;

  private LocalDateTime deletedAt;

  @Enumerated(STRING)
  private Role role = Role.USER;

  @OneToMany(mappedBy = "member", cascade = CascadeType.ALL)
  private final List<Booking> bookings = new ArrayList<>();

  @OneToMany(mappedBy = "seller", cascade = CascadeType.ALL)
  private final List<Transfer> transfers = new ArrayList<>();

  @OneToMany(mappedBy = "bidder", cascade = CascadeType.ALL)
  private final List<Bid> bids = new ArrayList<>();

  @OneToMany(mappedBy = "member", cascade = CascadeType.ALL)
  private final List<Deposit> deposits = new ArrayList<>();

  @OneToMany(mappedBy = "member", cascade = CascadeType.ALL)
  private final List<Coin> coinTransactions = new ArrayList<>();

  @OneToMany(mappedBy = "member", cascade = CascadeType.ALL)
  private final List<Review> reviews = new ArrayList<>();

}
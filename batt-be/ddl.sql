-- PostgreSQL DDL Schema

-- Create tables
CREATE TABLE admin_action_log
(
    id          BIGSERIAL PRIMARY KEY,
    admin_id    BIGINT NOT NULL,
    created_at  TIMESTAMP(6),
    updated_at  TIMESTAMP(6),
    action_type VARCHAR(255) CHECK (action_type IN ('BLOCK_REVIEW', 'CREATE_PERFORMANCE', 'UPDATE_PERFORMANCE')),
    description VARCHAR(255),
    target_type VARCHAR(255) CHECK (target_type IN ('REVIEW', 'PERFORMANCE', 'USER'))
);

CREATE TABLE bid
(
    id                  BIGSERIAL PRIMARY KEY,
    bid_amount          INTEGER,
    bidder_id           BIGINT NOT NULL,
    created_at          TIMESTAMP(6),
    transfer_auction_id BIGINT NOT NULL,
    updated_at          TIMESTAMP(6)
);

CREATE TABLE booking
(
    id                      BIGSERIAL PRIMARY KEY,
    cancellation_fee        INTEGER,
    seat_count              INTEGER,
    total_amount            INTEGER,
    cancelled_date          TIMESTAMP(6),
    created_at              TIMESTAMP(6),
    member_id               BIGINT       NOT NULL,
    performance_schedule_id BIGINT       NOT NULL,
    updated_at              TIMESTAMP(6),
    booking_number          VARCHAR(255) NOT NULL UNIQUE,
    payment_key             VARCHAR(255),
    payment_method          VARCHAR(255) CHECK (payment_method IN ('TOSS')),
    status                  VARCHAR(255) CHECK (status IN ('PENDING', 'CONFIRMED', 'CANCELLED', 'TRANSFERRED'))
);

CREATE TABLE booking_seat
(
    id         BIGSERIAL PRIMARY KEY,
    price      INTEGER,
    booking_id BIGINT NOT NULL,
    created_at TIMESTAMP(6),
    seat_id    BIGINT NOT NULL,
    updated_at TIMESTAMP(6)
);

CREATE TABLE coin
(
    id               BIGSERIAL PRIMARY KEY,
    amount           BIGINT,
    created_at       TIMESTAMP(6),
    updated_at       TIMESTAMP(6),
    user_id          BIGINT NOT NULL,
    description      VARCHAR(255),
    transaction_type VARCHAR(255) CHECK (transaction_type IN ('EARNED', 'SPENT', 'REFUNDED'))
);

CREATE TABLE deposit
(
    id                  BIGSERIAL PRIMARY KEY,
    deposit_amount      INTEGER,
    created_at          TIMESTAMP(6),
    refund_date         TIMESTAMP(6),
    transfer_auction_id BIGINT NOT NULL,
    updated_at          TIMESTAMP(6),
    user_id             BIGINT NOT NULL,
    status              VARCHAR(255) CHECK (status IN ('DEPOSITED', 'REFUNDED', 'USED'))
);

CREATE TABLE member
(
    id             BIGSERIAL PRIMARY KEY,
    available_coin INTEGER,
    birth          DATE,
    coin_balance   INTEGER,
    is_active      BOOLEAN,
    created_at     TIMESTAMP(6),
    updated_at     TIMESTAMP(6),
    deleted_at     TIMESTAMP(6),
    email          VARCHAR(255) NOT NULL UNIQUE,
    name           VARCHAR(255) NOT NULL,
    phone_number   VARCHAR(255),
    provider_id    VARCHAR(255),
    provider_type  VARCHAR(255) CHECK (provider_type IN ('KAKAO', 'NAVER')),
    role           VARCHAR(255) CHECK (role IN ('USER', 'ADMIN')),
    sex            VARCHAR(255) CHECK (sex IN ('MAN', 'WOMAN'))
);

CREATE TABLE payment
(
    id          BIGSERIAL PRIMARY KEY,
    amount      INTEGER,
    booking_id  BIGINT       NOT NULL,
    created_at  TIMESTAMP(6),
    updated_at  TIMESTAMP(6),
    method      VARCHAR(255) CHECK (method IN ('TOSS')),
    payment_key VARCHAR(255) NOT NULL UNIQUE,
    status      VARCHAR(255) CHECK (status IN ('PENDING', 'COMPLETED', 'CANCELLED', 'FAILED'))
);

CREATE TABLE performance
(
    id                BIGSERIAL PRIMARY KEY,
    age_restriction   INTEGER,
    duration_minute   INTEGER,
    booking_open_date TIMESTAMP(6),
    created_at        TIMESTAMP(6),
    updated_at        TIMESTAMP(6),
    description       TEXT,
    description_url   VARCHAR(255),
    genre             VARCHAR(255) CHECK (genre IN
                                          ('MUSICAL', 'CONCERT', 'THEATER', 'DANCE', 'CLASSIC')),
    poster_image_url  VARCHAR(255),
    status            VARCHAR(255) CHECK (status IN ('SCHEDULE', 'OPEN', 'END')),
    title             VARCHAR(255) NOT NULL,
    venue_address     VARCHAR(255),
    venue_name        VARCHAR(255)
);

CREATE TABLE performance_schedule
(
    id                     BIGSERIAL PRIMARY KEY,
    available_seat         INTEGER,
    total_seat             INTEGER,
    created_at             TIMESTAMP(6),
    performance_end_date   TIMESTAMP(6),
    performance_id         BIGINT NOT NULL,
    performance_start_date TIMESTAMP(6),
    show_date              TIMESTAMP(6),
    show_time              TIMESTAMP(6),
    updated_at             TIMESTAMP(6),
    status                 VARCHAR(255) CHECK (status IN ('SCHEDULED', 'CANCELLED', 'COMPLETED'))
);

CREATE TABLE refund
(
    id               BIGSERIAL PRIMARY KEY,
    cancellation_fee INTEGER,
    refund_amount    INTEGER,
    created_at       TIMESTAMP(6),
    payment_id       BIGINT NOT NULL,
    updated_at       TIMESTAMP(6),
    reason           VARCHAR(255),
    status           VARCHAR(255) CHECK (status IN ('PENDING', 'COMPLETED', 'FAILED'))
);

CREATE TABLE review
(
    id             BIGSERIAL PRIMARY KEY,
    rating         DOUBLE PRECISION,
    booking_id     BIGINT NOT NULL,
    created_at     TIMESTAMP(6),
    performance_id BIGINT NOT NULL,
    updated_at     TIMESTAMP(6),
    user_id        BIGINT NOT NULL,
    content        TEXT
);

CREATE TABLE review_report
(
    id             BIGSERIAL PRIMARY KEY,
    created_at     TIMESTAMP(6),
    reporter_id    BIGINT NOT NULL,
    review_id      BIGINT NOT NULL,
    updated_at     TIMESTAMP(6),
    report_content VARCHAR(255),
    report_reason  VARCHAR(255) CHECK (report_reason IN ('OFF_TOPIC',
                                                         'ILLEGAL_CONTENT',
                                                         'FALSE_INFORMATION',
                                                         'SPAM_OR_ADVERTISEMENT',
                                                         'INAPPROPRIATE_LANGUAGE',
                                                         'HARASSMENT_OR_DEFAMATION',
                                                         'PERSONAL_INFORMATION_EXPOSURE',
                                                         'OTHER')),
    status         VARCHAR(255) CHECK (status IN ('PENDING', 'PROCESSED', 'REJECTED'))
);

CREATE TABLE seat
(
    id                      BIGSERIAL PRIMARY KEY,
    price                   INTEGER,
    created_at              TIMESTAMP(6),
    performance_schedule_id BIGINT       NOT NULL,
    updated_at              TIMESTAMP(6),
    grade                   VARCHAR(255) CHECK (grade IN ('VIP', 'R', 'S', 'A')),
    number                  VARCHAR(255) NOT NULL,
    status                  VARCHAR(255) CHECK (status IN ('AVAILABLE', 'RESERVED', 'SOLD'))
);

CREATE TABLE transfer
(
    id                  BIGSERIAL PRIMARY KEY,
    current_highest_bid INTEGER,
    auction_end_date    TIMESTAMP(6),
    auction_start_date  TIMESTAMP(6),
    booking_id          BIGINT NOT NULL,
    created_at          TIMESTAMP(6),
    seller_id           BIGINT NOT NULL,
    updated_at          TIMESTAMP(6),
    status              VARCHAR(255) CHECK (status IN ('ACTIVE', 'ENDED', 'CANCELLED'))
);

CREATE TABLE transfer_result
(
    id                  BIGSERIAL PRIMARY KEY,
    seller_reward_coin  INTEGER,
    winning_bid_amount  INTEGER,
    created_at          TIMESTAMP(6),
    transfer_auction_id BIGINT NOT NULL UNIQUE,
    updated_at          TIMESTAMP(6),
    winner_id           BIGINT NOT NULL,
    status              VARCHAR(255) CHECK (status IN ('COMPLETED', 'FAILED'))
);

-- Add foreign key constraints
ALTER TABLE admin_action_log
    ADD CONSTRAINT fk_admin_action_log_admin_id
        FOREIGN KEY (admin_id) REFERENCES member (id);

ALTER TABLE bid
    ADD CONSTRAINT fk_bid_bidder_id
        FOREIGN KEY (bidder_id) REFERENCES member (id);

ALTER TABLE bid
    ADD CONSTRAINT fk_bid_transfer_auction_id
        FOREIGN KEY (transfer_auction_id) REFERENCES transfer (id);

ALTER TABLE booking
    ADD CONSTRAINT fk_booking_member_id
        FOREIGN KEY (member_id) REFERENCES member (id);

ALTER TABLE booking
    ADD CONSTRAINT fk_booking_performance_schedule_id
        FOREIGN KEY (performance_schedule_id) REFERENCES performance_schedule (id);

ALTER TABLE booking_seat
    ADD CONSTRAINT fk_booking_seat_booking_id
        FOREIGN KEY (booking_id) REFERENCES booking (id);

ALTER TABLE booking_seat
    ADD CONSTRAINT fk_booking_seat_seat_id
        FOREIGN KEY (seat_id) REFERENCES seat (id);

ALTER TABLE coin
    ADD CONSTRAINT fk_coin_user_id
        FOREIGN KEY (user_id) REFERENCES member (id);

ALTER TABLE deposit
    ADD CONSTRAINT fk_deposit_user_id
        FOREIGN KEY (user_id) REFERENCES member (id);

ALTER TABLE deposit
    ADD CONSTRAINT fk_deposit_transfer_auction_id
        FOREIGN KEY (transfer_auction_id) REFERENCES transfer (id);

ALTER TABLE payment
    ADD CONSTRAINT fk_payment_booking_id
        FOREIGN KEY (booking_id) REFERENCES booking (id);

ALTER TABLE performance_schedule
    ADD CONSTRAINT fk_performance_schedule_performance_id
        FOREIGN KEY (performance_id) REFERENCES performance (id);

ALTER TABLE refund
    ADD CONSTRAINT fk_refund_payment_id
        FOREIGN KEY (payment_id) REFERENCES payment (id);

ALTER TABLE review
    ADD CONSTRAINT fk_review_booking_id
        FOREIGN KEY (booking_id) REFERENCES booking (id);

ALTER TABLE review
    ADD CONSTRAINT fk_review_user_id
        FOREIGN KEY (user_id) REFERENCES member (id);

ALTER TABLE review
    ADD CONSTRAINT fk_review_performance_id
        FOREIGN KEY (performance_id) REFERENCES performance (id);

ALTER TABLE review_report
    ADD CONSTRAINT fk_review_report_reporter_id
        FOREIGN KEY (reporter_id) REFERENCES member (id);

ALTER TABLE review_report
    ADD CONSTRAINT fk_review_report_review_id
        FOREIGN KEY (review_id) REFERENCES review (id);

ALTER TABLE seat
    ADD CONSTRAINT fk_seat_performance_schedule_id
        FOREIGN KEY (performance_schedule_id) REFERENCES performance_schedule (id);

ALTER TABLE transfer
    ADD CONSTRAINT fk_transfer_booking_id
        FOREIGN KEY (booking_id) REFERENCES booking (id);

ALTER TABLE transfer
    ADD CONSTRAINT fk_transfer_seller_id
        FOREIGN KEY (seller_id) REFERENCES member (id);

ALTER TABLE transfer_result
    ADD CONSTRAINT fk_transfer_result_transfer_auction_id
        FOREIGN KEY (transfer_auction_id) REFERENCES transfer (id);

ALTER TABLE transfer_result
    ADD CONSTRAINT fk_transfer_result_winner_id
        FOREIGN KEY (winner_id) REFERENCES member (id);
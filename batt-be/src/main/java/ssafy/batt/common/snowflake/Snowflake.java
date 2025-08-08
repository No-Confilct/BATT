package ssafy.batt.common.snowflake;

import static java.lang.System.currentTimeMillis;
import static java.util.random.RandomGenerator.getDefault;

import org.springframework.stereotype.Component;

@Component
public class Snowflake {

  private static final int UNUSED_BITS = 11;
  private static final int EPOCH_BITS = 41;
  private static final int NODE_ID_BITS = 4;
  private static final int SEQUENCE_BITS = 8;

  private static final long MAX_NODE_ID = (1L << NODE_ID_BITS) - 1;
  private static final long MAX_SEQUENCE = (1L << SEQUENCE_BITS) - 1;

  private static final long NODE_ID = getDefault().nextLong(MAX_NODE_ID + 1);
  private static final long START_TIME_MILLIS = 1704067200000L; // 2024-01-01T00:00:00Z
  private long lastTimeMillis = START_TIME_MILLIS;
  private long sequence = 0L;

  public synchronized long nextId() {
    long currentTimeMillis = currentTimeMillis();

    if (currentTimeMillis < lastTimeMillis) {
      throw new IllegalStateException("Invalid Time");
    }

    if (currentTimeMillis == lastTimeMillis) {
      sequence = (sequence + 1) & MAX_SEQUENCE;
      if (sequence == 0) {
        currentTimeMillis = waitNextMillis(currentTimeMillis);
      }
    } else {
      sequence = 0;
    }

    lastTimeMillis = currentTimeMillis;
    long timestamp = currentTimeMillis - START_TIME_MILLIS;

    return (timestamp << (NODE_ID_BITS + SEQUENCE_BITS))
           | (NODE_ID << SEQUENCE_BITS)
           | sequence;
  }

  private long waitNextMillis(long currentTimestamp) {
    while (currentTimestamp <= lastTimeMillis) {
      currentTimestamp = currentTimeMillis();
    }
    return currentTimestamp;
  }
}
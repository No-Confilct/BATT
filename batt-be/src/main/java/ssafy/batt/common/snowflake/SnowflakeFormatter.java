package ssafy.batt.common.snowflake;

import org.springframework.stereotype.Component;

@Component
public class SnowflakeFormatter {

    public String formatId(long snowflakeId) {
        String id = String.format("%016d", snowflakeId);
        return id.replaceAll("(\\d{4})(?=\\d)", "$1-");
    }
}
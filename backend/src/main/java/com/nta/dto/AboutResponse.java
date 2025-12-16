package com.nta.dto;

import com.nta.model.AboutContent;
import com.nta.model.AboutStat;
import com.nta.model.AboutValue;

import java.util.List;

public class AboutResponse {

    private List<AboutStat> stats;
    private List<AboutValue> values;
    private List<AboutContent> content;

    public AboutResponse(List<AboutStat> stats, List<AboutValue> values, List<AboutContent> content) {
        this.stats = stats;
        this.values = values;
        this.content = content;
    }

    public List<AboutStat> getStats() {
        return stats;
    }

    public List<AboutValue> getValues() {
        return values;
    }

    public List<AboutContent> getContent() {
        return content;
    }
}

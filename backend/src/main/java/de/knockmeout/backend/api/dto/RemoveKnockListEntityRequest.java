package de.knockmeout.backend.api.dto;

import lombok.Data;

@Data
public class RemoveKnockListEntityRequest {
    private String listName;
    private int index;
}
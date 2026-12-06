package de.knockmeout.backend.api.dto;

import lombok.Data;

@Data
public class AddKnockListEntityRequest {
    private String listName;
    private String entity;
}
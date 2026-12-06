package de.knockmeout.backend.model;

import lombok.Getter;
import lombok.Setter;

import java.util.ArrayList;
import java.util.List;

public class KnockList {

    @Getter
    private List<String> entryList = new ArrayList();

    @Setter
    @Getter
    private String listName;

    public KnockList(String listName){
        this.listName = listName;
    }

    public void addToList(String entry){
        entryList.add(entry);
    }

    public void removeFromList(int index) {
        entryList.remove(index);
    }
}
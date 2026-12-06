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
    public void addToList(String entry, int index){
        entryList.add(index, entry);
    }
    public void removeFromListByIndex(int index){
        entryList.remove(index);
    }

    public void updateEntryByIndex(int index, String updatedEntry){
        removeFromListByIndex(index);
        addToList(updatedEntry, index);
    }
}
package de.knockmeout.backend.service;

import de.knockmeout.backend.model.KnockList;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Component
public class KnockListService {

    private List<KnockList> knockListList = new ArrayList<>();

    public KnockList createKnockList(String listName){

        var knockList = new KnockList(listName);
        knockListList.add(knockList);

        return knockList;
    }

    public void addKnockListEntity(String listName, String entity){
        var knocklist = getByName(listName);

        if (knocklist.isPresent()){
            knocklist.get().addToList(entity);
        } else {
            //TODO: If no List is present, give option to create new list.
            throw new RuntimeException("List not found");
        }
    }

    public List<KnockList> getAllLists(){
        return List.copyOf(knockListList);
    }

    public Optional<KnockList> getByName(String listName){
        for (KnockList knockList: knockListList){
            if (knockList.getListName().equals(listName)){
                return Optional.of(knockList);
            }
        }
        return Optional.empty();
    }
}

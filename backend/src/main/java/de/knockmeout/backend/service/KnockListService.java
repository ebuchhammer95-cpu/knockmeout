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

        var knocklist = getByNameOrThrowException(listName);
        knocklist.addToList(entity);
    }

    public void removeKnockListEntity(String listName, int index) {
        var knockList = getByNameOrThrowException(listName);
        knockList.removeFromList(index);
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

    private KnockList getByNameOrThrowException (String listName){
        var knocklist = getByName(listName);

        if (knocklist.isPresent()){
            return knocklist.get();
        } else {
            throw new RuntimeException("List not found");
        }
    }
}

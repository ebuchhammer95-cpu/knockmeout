package de.knockmeout.backend.api;

import de.knockmeout.backend.api.dto.AddKnockListEntityRequest;
import de.knockmeout.backend.api.dto.CreateKnockListRequest;
import de.knockmeout.backend.api.dto.RemoveKnockListEntityRequest;
import de.knockmeout.backend.model.KnockList;
import de.knockmeout.backend.service.KnockListService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/knocklist")
@RequiredArgsConstructor
public class KnockListController {

    private final KnockListService knockListService;

    @PostMapping
    public ResponseEntity<KnockList> createKnockList(@RequestBody CreateKnockListRequest request){
        return ResponseEntity.ok(knockListService.createKnockList(request.getListName()));
    }

    @PutMapping
    public ResponseEntity<Void> addKnockListEntity(@RequestBody AddKnockListEntityRequest request) {
        knockListService.addKnockListEntity(request.getListName(), request.getEntity());
        return ResponseEntity.ok().build();
    }

    @GetMapping
    public ResponseEntity<List<KnockList>> getAllKnockLists() {
        return ResponseEntity.ok(knockListService.getAllLists());
    }

    @GetMapping("/{listName}")
    public ResponseEntity<KnockList> getKnockList(@PathVariable String listName){
        var knockList = knockListService.getByName(listName);
        if (knockList.isPresent()){
            return  ResponseEntity.ok(knockList.get());
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping
    public ResponseEntity<Void> removeKnockListEntity(@RequestBody RemoveKnockListEntityRequest request){
        knockListService.removeKnockListEntity(request.getListName(), request.getIndex());
        return ResponseEntity.ok().build();
    }
}
package com.wms.repository;

import com.wms.entity.Inventory;
import com.wms.dto.InventorySummaryDto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface InventoryRepository extends JpaRepository<Inventory, Long> {

    @Query("SELECT i FROM Inventory i WHERE i.product.id = :productId AND i.warehouse.id = :warehouseId")
    Optional<Inventory> findByProductAndWarehouse(@Param("productId") Long productId, @Param("warehouseId") Long warehouseId);

    @Query("SELECT new com.wms.dto.InventorySummaryDto(p.id, w.id, p.sku, p.name, c.name, w.name, i.quantity, p.price) " +
            "FROM Inventory i " +
            "JOIN i.product p " +
            "LEFT JOIN p.category c " +
            "JOIN i.warehouse w")
    List<InventorySummaryDto> getInventorySummary();

    @Query("SELECT new com.wms.dto.InventorySummaryDto(p.id, w.id, p.sku, p.name, c.name, w.name, i.quantity, p.price) " +
            "FROM Inventory i " +
            "JOIN i.product p " +
            "LEFT JOIN p.category c JOIN i.warehouse w " +
            "WHERE LOWER(p.name) LIKE LOWER(CONCAT('%', :searchTerm, '%')) " +
            "OR LOWER(p.sku) LIKE LOWER(CONCAT('%', :searchTerm, '%'))")
    List<InventorySummaryDto> searchInventorySummary(@Param("searchTerm") String searchTerm);

    @Query("SELECT COUNT(i) FROM Inventory i WHERE i.quantity <= 10")
    long countLowStockItems();
}
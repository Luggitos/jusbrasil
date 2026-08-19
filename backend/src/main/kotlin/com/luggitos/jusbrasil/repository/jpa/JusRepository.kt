package com.luggitos.jusbrasil.repository.jpa

import com.luggitos.jusbrasil.repository.entity.ProcessEntity
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.stereotype.Repository

@Repository
interface JusRepository: JpaRepository<ProcessEntity, String> {

    fun findByProcessNumber(processNumber: String) : ProcessEntity?
}
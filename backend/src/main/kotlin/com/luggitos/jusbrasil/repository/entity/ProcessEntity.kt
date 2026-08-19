package com.luggitos.jusbrasil.repository.entity

import com.luggitos.jusbrasil.repository.dto.AssuntoDTO
import com.luggitos.jusbrasil.repository.dto.ClasseProcessoDTO
import com.luggitos.jusbrasil.repository.dto.SourceDTO
import jakarta.persistence.Embedded
import jakarta.persistence.Entity
import jakarta.persistence.GeneratedValue
import jakarta.persistence.GenerationType
import jakarta.persistence.Id
import jakarta.persistence.Table
import org.jetbrains.annotations.NotNull

@Entity
@Table(name = "processos")
class ProcessEntity(

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    var id: String? = null,

    @NotNull
    var score: Double,

    @NotNull
    @Embedded
    var source: SourceDTO,
)

package com.luggitos.jusbrasil.repository.dto

import com.fasterxml.jackson.annotation.JsonIgnoreProperties
import com.fasterxml.jackson.annotation.JsonProperty

data class SourceDTO(
    var tribunal: String,
    var grau: String,
    val numeroProcesso: String,

    @JsonProperty("classe")
    var classeProcesso: ClasseProcessoDTO,

    val dataAjuizamento: String,
    var orgaoJulgador: OrgaoJulgadorDTO,
    var assuntos: List<AssuntoDTO>,

    @JsonProperty("dataHoraUltimaAtualizacao")
    var dataUltimaAlteracao: String,

    var movimentos: List<MovimentosDTO>
)
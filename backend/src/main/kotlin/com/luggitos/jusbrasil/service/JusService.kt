package com.luggitos.jusbrasil.service

import com.luggitos.jusbrasil.exception.ProcessNotFoundException
import com.luggitos.jusbrasil.repository.dto.ProcessResponseDTO
import com.luggitos.jusbrasil.repository.dto.SiglaTribunal
import com.luggitos.jusbrasil.repository.entity.ProcessEntity
import com.luggitos.jusbrasil.repository.jpa.JusRepository
import com.luggitos.jusbrasil.utils.CnjUtils
import org.springframework.stereotype.Service

@Service
class JusService (
    var jusRepository: JusRepository
){
    fun getProcess(processNumber: String): ProcessResponseDTO{

        // Format the processNumber into only digits
        val normalizedProcessNumber: String = CnjUtils.format(processNumber)

        val process: ProcessEntity = jusRepository.findByProcessNumber(normalizedProcessNumber)
            ?: throw ProcessNotFoundException()

        //  Discover which endpoint we gonna call
        val codigoEndpoint: SiglaTribunal = CnjUtils.endpoint(normalizedProcessNumber)

        //TODO IMPLEMENTAR RETURN DESSA CLASSE
        return ProcessResponseDTO(
            null,
            1.2,
            null
        )
    }
}
package com.luggitos.jusbrasil.controller

import com.luggitos.jusbrasil.repository.dto.ProcessResponseDTO
import com.luggitos.jusbrasil.service.JusService
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.PathVariable
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RestController

@RestController
@RequestMapping("/jusbrasil")
class JusController(
    private var jusService: JusService
){
    @GetMapping("/{processId}")
    fun getProcess(@PathVariable processNumber: String): ProcessResponseDTO {

        return jusService.getProcess(processNumber)
    }
}

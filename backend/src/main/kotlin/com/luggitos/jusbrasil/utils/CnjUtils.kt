package com.luggitos.jusbrasil.utils

import com.luggitos.jusbrasil.repository.dto.SiglaTribunal

object CnjUtils {

    /**
     * Function to discover which endpoint we gonna call, discover which
     * justice and which state it's the court
     * @param processNumber The number of the process
     * @return [SiglaTribunal]
     * */
    fun endpoint(processNumber: String): SiglaTribunal {

        val normalized: String = format(processNumber)

        require(normalized.length == 20){
            "Número de proceso inválido"
        }

        val justice: Int = normalized.substring(13, 14).toInt()
        val tribunal: Int = normalized.substring(14, 16).toInt()

        val siglaTribunal: SiglaTribunal = getSigla(justice, tribunal)

        return siglaTribunal
    }

    /**
     * Function to format the process number (NNNNNNN-DD.AAAA.J.TR.OOOO)
     * into (NNNNNNNDDAAAAJTROOOO)
     * @param processNumber The number of the process
     * @return String
     * */
    fun format(processNumber: String): String{
        val normalized: String = processNumber
            .replace(".", "")
            .replace("-", "")
            .trim()

        return normalized
    }

    /**
     * Discover which is the "sigla" of the justice and location
     * @param justice Which justice it's gonna be
     * @param tribunal Which tribunal it's gonna be
     * @return [SiglaTribunal]
     */
    private fun getSigla(justice: Int, tribunal: Int): SiglaTribunal {
        /*
         * justice code {
         * 1 -> STF
         * 2 -> CNJ
         * 3 -> STJ
         * 4 -> JFederal
         * 5 -> JTrabalho
         * 6 -> JEleitoral
         * 7 -> JMilitarUnião
         * 8 -> JEstadualDF
         * 9 -> JMilitarEstadual
         */
        val codigo = when (justice) {
            1 -> "STF"
            2 -> "CNJ"
            3 -> "STJ"

            4 -> if (tribunal == 90) "CJF" else "TRF$tribunal"

            5 -> when (tribunal) {
                0 -> "TST"
                90 -> "CSJT"
                else -> "TRT$tribunal"
            }

            6 -> if (tribunal == 0) "TSE" else "TRE-${estadoPor(tribunal)}"

            7 -> if (tribunal == 0) "STM" else "CJM$tribunal"

            8 -> "TJ${estadoPor(tribunal)}"

            9 -> "TJM${estadoMilitarPor(tribunal)}"

            else -> throw IllegalArgumentException("Justiça desconhecida: $justice")
        }

        return SiglaTribunal(codigo)
    }

    private fun estadoPor(tribunal: Int): String =
        ESTADOS[tribunal] ?: throw IllegalArgumentException("Tribunal desconhecido: $tribunal")

    /**
     * Only MG (13), RS (21), and SP (26) have their own Tribunal de Justiça Militar,
     * per Anexo VII of Resolução CNJ nº 65/2008.
     */
    private fun estadoMilitarPor(tribunal: Int): String = when (tribunal) {
        13 -> "MG"
        21 -> "RS"
        26 -> "SP"
        else -> throw IllegalArgumentException("Justiça Militar Estadual inexistente para o tribunal: $tribunal")
    }


    /**
     * Estados e Distrito Federal, em ordem alfabética (Art. 1º, §5º, incisos V e VII),
     * usados tanto pela Justiça Eleitoral (J=6) quanto pela Justiça Estadual (J=8).
     */
    private val ESTADOS: Map<Int, String> = mapOf(
        1 to "AC", 2 to "AL", 3 to "AP", 4 to "AM", 5 to "BA", 6 to "CE", 7 to "DF",
        8 to "ES", 9 to "GO", 10 to "MA", 11 to "MT", 12 to "MS", 13 to "MG", 14 to "PA",
        15 to "PB", 16 to "PR", 17 to "PE", 18 to "PI", 19 to "RJ", 20 to "RN", 21 to "RS",
        22 to "RO", 23 to "RR", 24 to "SC", 25 to "SE", 26 to "SP", 27 to "TO"
    )
}
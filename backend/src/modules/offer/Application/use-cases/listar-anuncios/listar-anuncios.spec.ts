import { Mocked, vi } from "vitest";
import { ListarAnuncios } from "./listar-anuncios.js";
import { AnuncioRepository } from "../../ports/anuncio-repository.js";
import { Anuncio } from "../../../Domain/anuncio.js";

describe('ListarAnuncios.execute()', () => {
    let anuncioRepository: Mocked<AnuncioRepository>
    let useCase: ListarAnuncios

    beforeEach(() => {
        anuncioRepository = {
            findAll: vi.fn()
        }
        useCase = new ListarAnuncios(anuncioRepository)
    })

    it('deve retornar uma lista de anúncios', async() => {
        const anuncios: Anuncio[] = [
            {
                "id": 1n,
                "preco": 88,
                "link": "https://example.test/mercado-livre/item-1-1",
                "marketplace": "Mercado Livre",
                "images": [
                    {
                        "id": 1n,
                        "is_main": true,
                        "url": "https://picsum.photos/seed/tacaro-1-1/400/400"
                    },
                    {
                        "id": 2n,
                        "is_main": false,
                        "url": "https://picsum.photos/seed/tacaro-1-2/400/400"
                    },
                    {
                        "id": 3n,
                        "is_main": false,
                        "url": "https://picsum.photos/seed/tacaro-1-3/400/400"
                    },
                    {
                        "id": 4n,
                        "is_main": false,
                        "url": "https://picsum.photos/seed/tacaro-1-4/400/400"
                    },
                    {
                        "id": 5n,
                        "is_main": false,
                        "url": "https://picsum.photos/seed/tacaro-1-5/400/400"
                    }
                ]
            },
            {
                "id": 2n,
                "preco": 109.48,
                "link": "https://example.test/amazon/item-1-2",
                "marketplace": "Amazon",
                "images": [
                    {
                        "id": 6n,
                        "is_main": true,
                        "url": "https://picsum.photos/seed/tacaro-1-1/400/400"
                    },
                    {
                        "id": 7n,
                        "is_main": false,
                        "url": "https://picsum.photos/seed/tacaro-1-2/400/400"
                    },
                    {
                        "id": 8n,
                        "is_main": false,
                        "url": "https://picsum.photos/seed/tacaro-1-3/400/400"
                    },
                    {
                        "id": 9n,
                        "is_main": false,
                        "url": "https://picsum.photos/seed/tacaro-1-4/400/400"
                    },
                    {
                        "id": 10n,
                        "is_main": false,
                        "url": "https://picsum.photos/seed/tacaro-1-5/400/400"
                    }
                ]
            }
        ]

        anuncioRepository.findAll.mockResolvedValue(anuncios);

        const resultado = await useCase.execute();

        expect(resultado).toEqual(anuncios);
    })

    it('deve retornar lista vazia', async() => {
        const anuncios: Anuncio[] = []

        anuncioRepository.findAll.mockResolvedValue(anuncios)

        const resultado = await useCase.execute();

        expect(resultado).toEqual([]);
    })

    it('deve propagar erro do repositório', async() => {
        const erro = new Error("erro ao consultar anuncios");

        anuncioRepository.findAll.mockRejectedValue(erro);

        await expect(useCase.execute()).rejects.toThrow("erro ao consultar anuncios");
    })
});
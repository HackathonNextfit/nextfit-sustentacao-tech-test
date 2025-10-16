
using NextFit.Application.DTOs; using NextFit.Domain.Interfaces;
namespace NextFit.Application.Services;
public class PedidoService
{
    private readonly IPedidoRepository _repo;
    public PedidoService(IPedidoRepository repo)=>_repo=repo;
    public async Task<decimal> CalcularTotalAsync(PedidoDTO dto)
    {
        var subtotal = dto.Itens.Sum(i=>i.Preco*i.Qtd);
        var totalHistorico = await _repo.GetTotalHistoricoComprasAsync(dto.ClienteId);
        var bonus = Math.Min(totalHistorico*0.02m,100m);
        var totalComBonus = subtotal - bonus;
        if(!string.IsNullOrWhiteSpace(dto.Cupom)) totalComBonus *= 0.9m;
        return Math.Round(totalComBonus,2,MidpointRounding.AwayFromZero);
    }
}

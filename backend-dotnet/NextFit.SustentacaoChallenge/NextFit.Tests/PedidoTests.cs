
using NextFit.Application.DTOs; using NextFit.Application.Services; using NextFit.Domain.Interfaces;
public class RepoFake : IPedidoRepository { public Task<decimal> GetTotalHistoricoComprasAsync(int clienteId)=>Task.FromResult(1000m); }
public class PedidoTests
{
    [Xunit.Fact]
    public async Task Deve_Calcular_Total_Corretamente()
    {
        var svc = new PedidoService(new RepoFake());
        var dto = new PedidoDTO{ ClienteId=1, Cupom="CUPOM10", Itens=new(){ new ItemDTO("A",200m,1)} };
        var total = await svc.CalcularTotalAsync(dto);
        Xunit.Assert.Equal(160m, total);
    }
}

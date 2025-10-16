
namespace NextFit.Domain.Interfaces;
public interface IPedidoRepository { Task<decimal> GetTotalHistoricoComprasAsync(int clienteId); }

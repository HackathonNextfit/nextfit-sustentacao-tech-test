
namespace NextFit.Application.DTOs;
public record ItemDTO(string Nome, decimal Preco, int Qtd);
public class PedidoDTO { public int ClienteId { get; set; } public string? Cupom { get; set; } public List<ItemDTO> Itens { get; set; } = new(); }

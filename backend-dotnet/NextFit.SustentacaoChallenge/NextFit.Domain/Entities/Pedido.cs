
namespace NextFit.Domain.Entities;
public class Pedido { public int Id { get; set; } public int ClienteId { get; set; } public decimal Total { get; set; } public string Status { get; set; } = "PENDENTE"; public DateTime DataCriacao { get; set; } }


using NextFit.Application.Services; using NextFit.Infrastructure.Data; using NextFit.Infrastructure.Repositories; using NextFit.Application.DTOs;
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddEndpointsApiExplorer(); builder.Services.AddSwaggerGen();
var conn = builder.Configuration.GetConnectionString("Default") ?? Environment.GetEnvironmentVariable("ConnectionStrings__DefaultConnection") ?? "Host=localhost;Database=nextfit;Username=postgres;Password=postgres";
builder.Services.AddSingleton(new AppDbContext(conn));
builder.Services.AddScoped<PedidoService>();
builder.Services.AddScoped<PedidoRepository>();
builder.Services.AddScoped<NextFit.Domain.Interfaces.IPedidoRepository, PedidoRepository>();
var app = builder.Build(); app.UseSwagger(); app.UseSwaggerUI();
app.MapPost("/api/pedidos/calcular-total", async (PedidoService svc, PedidoDTO dto)=> Results.Ok(new { total = await svc.CalcularTotalAsync(dto)}));
app.Run();

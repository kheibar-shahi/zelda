using Microsoft.EntityFrameworkCore;
using ZeldaApi.Contexts;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDbContext<ZeldaContext>(
    options => options.UseSqlite("Data Source=Zelda.db")
);

builder.Services.AddCors(options =>
    options.AddPolicy("AllowAll", policy => policy
        .AllowAnyHeader()
        .AllowAnyMethod()
        .AllowAnyOrigin())
);

builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

var app = builder.Build();

// Oppretter SQLite-databasen første gang API-et starter.
using (var scope = app.Services.CreateScope())
{
    scope.ServiceProvider.GetRequiredService<ZeldaContext>().Database.EnsureCreated();
}

app.UseCors("AllowAll");

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseAuthorization();

app.MapControllers();

app.Run();

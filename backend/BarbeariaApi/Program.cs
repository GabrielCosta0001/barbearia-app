using BarbeariaApi.Data;
using Microsoft.EntityFrameworkCore;
using Scalar.AspNetCore;

namespace BarbeariaApi
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            // Add services to the container.
            builder.Services.AddControllers();
            builder.Services.AddOpenApi();

            // CORS
            builder.Services.AddCors(options =>
            {
                options.AddPolicy("AllowAll", policy =>
                {
                    policy.AllowAnyOrigin()
                          .AllowAnyHeader()
                          .AllowAnyMethod();
                });
            });

            // Conexão com o banco
            builder.Services.AddDbContext<AppDbContext>(options =>
            {
                options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection"));
            });


            var app = builder.Build();

            // Habilitar CORS
            app.UseCors("AllowAll");

            // Configurações de desenvolvimento
            if (app.Environment.IsDevelopment())
            {
                app.MapScalarApiReference();
                app.MapOpenApi();
            }

            // Middleware
            app.UseHttpsRedirection();
            app.UseAuthorization();

            // Controllers
            app.MapControllers();

            // Rodar a API
            app.Run();
        }
    }
}

using BarbeariaApi.Data;
using BarbeariaApi.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace BarbeariaApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class LoginController : ControllerBase
    {
        private readonly AppDbContext _context;

        public LoginController(AppDbContext context)
        {
            _context = context;
        }

        // ================================
        // 📘 CADASTRAR
        // ================================
        [HttpPost("cadastrar")]
        public async Task<IActionResult> Cadastrar([FromBody] LoginModel usuario)
        {
            if (usuario == null)
                return BadRequest(new { message = "Dados inválidos." });

            if (string.IsNullOrEmpty(usuario.Email) || string.IsNullOrEmpty(usuario.Senha))
                return BadRequest(new { message = "Email e senha são obrigatórios." });

            // Verificar se email já existe
            var existe = await _context.Login
                .FirstOrDefaultAsync(u => u.Email == usuario.Email);

            if (existe != null)
                return BadRequest(new { message = "Este email já está cadastrado." });

            // Salvar no banco
            _context.Login.Add(usuario);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Usuário cadastrado com sucesso!" });
        }

        // 
        // 🔐 LOGIN
        // 
        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginModel usuario)
        {
            var user = await _context.Login
                .FirstOrDefaultAsync(x => x.Email == usuario.Email && x.Senha == usuario.Senha);

            if (user == null)
                return Unauthorized(new { message = "Email ou senha incorretos." });

            return Ok(new { message = "Login realizado com sucesso!" });
        }
    }
}

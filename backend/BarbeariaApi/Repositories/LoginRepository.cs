using BarbeariaApi.Models;

namespace BarbeariaApi.Repositories
{
    public class LoginRepository
    {
        public interface IUsuarioRepository
        {
            Task<LoginModel> CadastrarAsync(LoginModel usuario);
            Task<LoginModel?> LoginAsync(string email, string senha);
        }
    }
}


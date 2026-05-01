import { Controller, Post, Body, BadRequestException } from '@nestjs/common';
import { createClient } from '@supabase/supabase-js';

@Controller('auth')
export class AuthController {
  private supabaseAdmin;

  constructor() {
    // Inicializa o cliente Admin que ignora limites de e-mail
    this.supabaseAdmin = createClient(
      process.env.SUPABASE_URL || '',
      process.env.SUPABASE_SERVICE_ROLE_KEY || ''
    );
  }

  @Post('register')
  async register(@Body() body: any) {
    const { email, password, fullName, cpf, phone } = body;

    // 1. Criar usuário sem enviar e-mail de confirmação
    const { data: authData, error: authError } = await this.supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true, // Já cria confirmado!
      user_metadata: { full_name: fullName }
    });

    if (authError) {
      throw new BadRequestException(authError.message);
    }

    // 2. Criar perfil na tabela profiles
    const { error: profileError } = await this.supabaseAdmin
      .from('profiles')
      .insert([
        {
          id: authData.user.id,
          full_name: fullName,
          document_cpf: cpf,
          phone: phone,
          verified: true
        }
      ]);

    if (profileError) {
      // Se der erro no perfil, removemos o usuário criado para não sujar o banco
      await this.supabaseAdmin.auth.admin.deleteUser(authData.user.id);
      throw new BadRequestException(profileError.message);
    }

    return { success: true, user: authData.user };
  }
}

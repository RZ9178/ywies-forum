# email_service.py
# 邮件验证码发送服务
# 配置通过环境变量：
#   SMTP_HOST    例如 smtp.qq.com / smtp.gmail.com
#   SMTP_PORT    例如 465（SSL）
#   SMTP_USER    发件邮箱
#   SMTP_PASS    发件邮箱授权码/应用密码
# 也可以不用 SMTP，改用 Brevo HTTP API（Render 免费实例可用）：
#   BREVO_API_KEY   Brevo API key
#   EMAIL_FROM     已在 Brevo 验证的发件邮箱
#   EMAIL_FROM_NAME 可选，默认 YWIES 论坛
# 没配置时走"测试模式"：验证码打印到终端，不真实发邮件（本地开发用）

import json
import os
import smtplib
import ssl
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from email.header import Header

import requests


def _brevo_ready():
    return bool(os.getenv("BREVO_API_KEY") and os.getenv("EMAIL_FROM"))


def is_configured():
    return _brevo_ready() or bool(
        os.getenv("SMTP_HOST") and os.getenv("SMTP_USER") and os.getenv("SMTP_PASS")
    )


def _email_html(code):
    return f"""
    <div style="font-family: sans-serif; padding: 24px; color: #222;">
      <h2>YWIES 论坛注册</h2>
      <p>你的验证码是：</p>
      <p style="font-size: 28px; font-weight: bold; color: #c6dd4e; letter-spacing: 4px;">{code}</p>
      <p>验证码 5 分钟内有效，请勿泄露给他人。</p>
    </div>
    """


def _send_brevo(to_email, code):
    from_email = os.getenv("EMAIL_FROM")
    from_name = os.getenv("EMAIL_FROM_NAME", "YWIES 论坛")
    payload = {
        "sender": {"name": from_name, "email": from_email},
        "to": [{"email": to_email}],
        "subject": "YWIES 论坛 验证码",
        "htmlContent": _email_html(code),
    }
    try:
        resp = requests.post(
            "https://api.brevo.com/v3/smtp/email",
            headers={
                "api-key": os.getenv("BREVO_API_KEY"),
                "content-type": "application/json",
                "accept": "application/json",
            },
            data=json.dumps(payload),
            timeout=20,
        )
        if resp.status_code in (200, 201, 202):
            print(f"[邮件] Brevo 已发送验证码到 {to_email}")
            return True
        print(f"[邮件] Brevo 返回 {resp.status_code}: {resp.text[:300]}")
        return False
    except Exception as e:
        print(f"[邮件] Brevo 发送失败：{e}")
        return False


def send_code(to_email: str, code: str) -> bool:
    """发送验证码邮件。返回 True 表示成功。"""
    if not is_configured():
        print(f"[邮件-测试模式] 给 {to_email} 的验证码是：{code}")
        return True
    if _brevo_ready():
        return _send_brevo(to_email, code)

    host = os.getenv("SMTP_HOST")
    port = int(os.getenv("SMTP_PORT", "465"))
    user = os.getenv("SMTP_USER")
    password = os.getenv("SMTP_PASS")

    msg = MIMEMultipart()
    msg["From"] = Header(f"YWIES 论坛 <{user}>", "utf-8")
    msg["To"] = to_email
    msg["Subject"] = Header("YWIES 论坛 验证码", "utf-8")
    msg.attach(MIMEText(_email_html(code), "html", "utf-8"))

    context = ssl.create_default_context()
    timeout = int(os.getenv("SMTP_TIMEOUT", "20"))
    try:
        if port == 465:
            # SSL 直连（QQ邮箱等）
            with smtplib.SMTP_SSL(host, port, timeout=timeout, context=context) as server:
                server.login(user, password)
                server.sendmail(user, to_email, msg.as_string())
        else:
            # 587 端口用 STARTTLS（Outlook / Gmail 等）
            with smtplib.SMTP(host, port, timeout=timeout) as server:
                server.starttls(context=context)
                server.login(user, password)
                server.sendmail(user, to_email, msg.as_string())
        print(f"[邮件] 已发送验证码到 {to_email}")
        return True
    except Exception as e:
        print(f"[邮件] 发送失败：{e}")
        return False

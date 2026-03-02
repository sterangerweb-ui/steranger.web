import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;
import java.util.Properties;
import javax.mail.*;
import javax.mail.internet.*;

public class CheckoutServlet extends HttpServlet {

protected void doPost(HttpServletRequest request, HttpServletResponse response)
        throws ServletException, IOException {

    String orderData = request.getParameter("orderData");
    String email = request.getParameter("email");

    final String senderEmail = "yourgmail@gmail.com";
    final String senderPassword = "your_app_password";

    Properties props = new Properties();
    props.put("mail.smtp.auth", "true");
    props.put("mail.smtp.starttls.enable", "true");
    props.put("mail.smtp.host", "smtp.gmail.com");
    props.put("mail.smtp.port", "587");

    Session session = Session.getInstance(props,
        new Authenticator() {
            protected PasswordAuthentication getPasswordAuthentication() {
                return new PasswordAuthentication(senderEmail, senderPassword);
            }
        });

    try {

        Message message = new MimeMessage(session);
        message.setFrom(new InternetAddress(senderEmail));
        message.setRecipients(Message.RecipientType.TO,
                InternetAddress.parse(email));
        message.setSubject("Your Order - Steranger Electronics");
        message.setText("Thank you for your order!\n\nYour Items:\n" + orderData);

        Transport.send(message);

        response.getWriter().println("Email Sent Successfully!");

    } catch (MessagingException e) {
        throw new RuntimeException(e);
    }
}
}
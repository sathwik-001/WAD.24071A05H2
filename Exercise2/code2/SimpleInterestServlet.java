

import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;

public class SimpleInterestServlet extends HttpServlet {

    protected void doPost(HttpServletRequest req, HttpServletResponse res)
            throws ServletException, IOException {

        res.setContentType("text/html");
        PrintWriter out = res.getWriter();

        // Get values from form
        double principal = Double.parseDouble(req.getParameter("principal"));
        double rate = Double.parseDouble(req.getParameter("rate"));
        double time = Double.parseDouble(req.getParameter("time"));

        // Calculate Simple Interest
        double si = (principal * rate * time) / 100;

        // Display result
        out.println("<html><body>");
        out.println("<h2>Simple Interest Calculation</h2>");
        out.println("<p>Principal Amount: " + principal + "</p>");
        out.println("<p>Rate of Interest: " + rate + "%</p>");
        out.println("<p>Time: " + time + " years</p>");
        out.println("<h3>Simple Interest = " + si + "</h3>");
        out.println("<h3>24071A05H2 @external 2025-26</h3>");
        out.println("</body></html>");
    }
}
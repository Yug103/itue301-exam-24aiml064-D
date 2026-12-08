from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak

out=r'C:\xampp\mysql\AWDF_PRAC\AWDF\report\RollNo_SetA_Report.pdf'
doc=SimpleDocTemplate(out,pagesize=A4,rightMargin=42,leftMargin=42,topMargin=42,bottomMargin=42)
styles=getSampleStyleSheet(); styles.add(ParagraphStyle(name='TitleCenter',parent=styles['Title'],alignment=TA_CENTER)); styles.add(ParagraphStyle(name='Small',parent=styles['BodyText'],fontSize=9,leading=12))
story=[]
def h(text,level=1): story.append(Paragraph(text,styles['Heading%d'%level])); story.append(Spacer(1,7))
def p(text): story.append(Paragraph(text,styles['BodyText'])); story.append(Spacer(1,5))

def footer(canvas,doc):
 canvas.saveState(); canvas.setFont('Helvetica',8); canvas.drawString(42,20,'SwiftParcel – ITUE301 Set A'); canvas.drawRightString(A4[0]-42,20,f'Page {doc.page}'); canvas.restoreState()

story += [Spacer(1,70),Paragraph('CHARUSAT UNIVERSITY',styles['TitleCenter']),Paragraph('ITUE301 – Advanced Web Development Frameworks',styles['Heading2']),Spacer(1,25),Paragraph('SwiftParcel Courier Booking & Tracking System',styles['TitleCenter']),Spacer(1,18),Paragraph('Set A Practical Examination Report',styles['Heading2']),Spacer(1,60),Table([['Student Name','____________________________'],['Roll Number','____________________________'],['Batch','____________________________'],['Submission Date','December 8, 2026']],colWidths=[120,330],style=[('GRID',(0,0),(-1,-1),0.5,colors.grey),('BACKGROUND',(0,0),(0,-1),colors.HexColor('#eef3fb'))]),PageBreak()]

h('1. Project overview'); p('SwiftParcel is a MERN courier booking and tracking application. It supports customer registration/login, secure JWT sessions, server-calculated booking charges, parcel listing/filtering/cancellation, and agent-only hub and status operations.')
h('2. Technologies'); p('React 19, Vite, React Router, Express.js, Node.js, MongoDB, Mongoose, JWT, bcryptjs, node-cache, and Node.js EventEmitter.')
h('3. Architecture and folder structure'); p('The project is separated into `frontend/` and `backend/`. Backend logic is organized into models, controllers, routes, middleware, events and listeners. React uses Context API, protected routes, reusable components and lazy-loaded AgentPanel.')

h('4. Task 1 – React architecture and UI'); p('Implemented LoginPage, BookParcelPage, MyParcelsPage, AgentPanel, Navbar, ParcelCard, ProtectedRoute and AuthContext. ParcelCard remains presentational. Booking charge is derived during rendering as ₹50 + ₹20 × weight, multiplied by 1.5 for express and rounded.'); p('Actual UI screenshots: capture login, live charge, My Parcels, status card and Agent Panel in screenshots/task1/.')

h('5. Task 2 – API integration and performance'); p('Frontend calls the backend through `VITE_API_URL`, keeps parcel/loading/error states separately, filters with `.filter()`, updates cancellation from the server response, and lazily loads AgentPanel with React.lazy/Suspense.')
build=[['Build state','Main JS','Separate chunk'],['After lazy loading','274.37 kB (86.99 kB gzip)','AgentPanel 1.81 kB (0.82 kB gzip)']]
t=Table(build,colWidths=[170,160,170],repeatRows=1); t.setStyle(TableStyle([('GRID',(0,0),(-1,-1),0.5,colors.grey),('BACKGROUND',(0,0),(-1,0),colors.HexColor('#2458d8')),('TEXTCOLOR',(0,0),(-1,0),colors.white)])); story.append(t); story.append(Spacer(1,8)); p('A genuine before-lazy build was not available because lazy loading was included during implementation. Build and DevTools evidence must be captured in screenshots/task2/.')

h('6. Task 3 – REST API and middleware'); p('Implemented public register/login, JWT auth, role authorization, request logging, parcel validation, structured 404 and global error handling. Registration always forces customer role. JWT expires after one hour.')
h('7. Task 4 – MongoDB and Mongoose'); p('Created exactly Customer, Hub and Parcel collections with timestamps. Customer email is unique and lowercase. Hub pincode is six digits. Parcel has compound `{ customerId: 1, createdAt: -1 }` indexing. Seed creates the test customer, agent and three hubs, including an unavailable hub.')
p('Genuine seed evidence: customer@swiftparcel.test / Customer@123; agent@swiftparcel.test / Agent@123.')

h('8. Task 5 – cache and events'); cache=[['Measurement','1','2','3','Average'],['MISS (ms)','12.50','12.15','12.03','12.22'],['HIT (ms)','10.84','10.15','10.18','10.39']]
t=Table(cache,colWidths=[140,70,70,70,70]); t.setStyle(TableStyle([('GRID',(0,0),(-1,-1),0.5,colors.grey),('BACKGROUND',(0,0),(-1,0),colors.HexColor('#2458d8')),('TEXTCOLOR',(0,0),(-1,0),colors.white)])); story.append(t); story.append(Spacer(1,8)); p('Cache hits averaged 10.39 ms versus 12.22 ms for misses, because MongoDB was avoided in the local in-memory hit path.')
h('Event evidence'); p('[POST] [/api/v1/parcels] [201] [3.78 ms]')
p('[NOTIFY] start 2026-12-08T09:21:21.735Z SPMXEHP6BOVTJ6O')
p('[NOTIFY] done 2026-12-08T09:21:23.736Z Anand')
p('The POST response was logged before notification start and completion occurred approximately two seconds later.')

h('9. Scaling analysis'); p('In a three-instance deployment, node-cache remains process-local and can become inconsistent. In-process EventEmitter only reaches listeners in that process. Redis should provide shared cache state. Redis Pub/Sub or RabbitMQ should distribute durable event processing.')
h('10. Testing summary'); p('Verified: customer login, public hubs, customer parcel booking, express charge 150 for 2.5 kg, parcel listing, cache MISS/HIT and EventEmitter timing. Remaining manual evidence: browser screenshots, Postman role/validation screenshots, MongoDB Compass screenshots and cancellation/status transition screenshots.')
h('11. Conclusion'); p('The complete MERN implementation is in place with modular backend middleware/controllers/models/routes, a responsive protected React frontend, database seed data, cache invalidation and asynchronous event processing. Genuine manual tool screenshots and final RollNo details remain to be added by the student.')

story.append(Spacer(1,20)); p('Evidence locations: `AWDF/screenshots/task1` through `AWDF/screenshots/task5`; detailed commands and API documentation are in `AWDF/README.md`.')
doc.build(story,onFirstPage=footer,onLaterPages=footer)
print(out)

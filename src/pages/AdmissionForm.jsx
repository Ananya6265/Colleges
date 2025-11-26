export function AdmissionForm() {
return (
<div className="container py-5 d-flex justify-content-center">
<div className="card shadow-lg p-5 rounded-4" style={{ maxWidth: "850px", width: "100%" }}>
<h2 className="text-center  fw-bold mb-4" style={{color: "#ff7a18"}}>Admission Form</h2>


<form className="row g-4">
<div className="col-md-6">
<label className="form-label fw-semibold">Full Name</label>
<input type="text" className="form-control form-control-lg" placeholder="Enter full name" />
</div>


<div className="col-md-6">
<label className="form-label fw-semibold">Email</label>
<input type="email" className="form-control form-control-lg" placeholder="Enter email" />
</div>


<div className="col-md-6">
<label className="form-label fw-semibold">Phone Number</label>
<input type="text" className="form-control form-control-lg" placeholder="Enter phone number" />
</div>


<div className="col-md-6">
<label className="form-label fw-semibold">Date of Birth</label>
<input type="date" className="form-control form-control-lg" />
</div>


<div className="col-md-6">
<label className="form-label fw-semibold">Gender</label>
<select className="form-select form-select-lg">
<option>Male</option>
<option>Female</option>
<option>Other</option>
</select>
</div>


<div className="col-md-6">
<label className="form-label fw-semibold">Select Course</label>
<select className="form-select form-select-lg">
<option>BCA</option>
<option>BBA</option>
<option>BCom</option>
<option>MBA</option>
</select>
</div>


<div className="col-12">
<label className="form-label fw-semibold">Address</label>
<textarea className="form-control form-control-lg" rows="3" placeholder="Enter full address"></textarea>
</div>


<div className="col-12 text-center">
<button type="submit" className="btn  btn-lg text-light fw-bold px-5 py-2 rounded-pill shadow-sm" style={{ background: "#ff7a18" }}>
Submit Application
</button>
</div>
</form>
</div>
</div>
);
}


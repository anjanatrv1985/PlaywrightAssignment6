const { faker } = require("@faker-js/faker");
const { test,expect } = require("@playwright/test");
const { DateTime } = require("luxon");


test("Create booking with Dynamic request body",async({request})=>
{
    const firstName=faker.person.firstName();
    const lastName=faker.person.lastName();
    const totalPrice=faker.number.int({min:100,max:1000});

    const checkinDate=DateTime.now().toFormat('yyyy-MM-dd');
    const checkOutDate = DateTime.now().plus({days: 1}).toFormat("yyyy-MM-dd");

    const bookingPayload=
    {
        firstname:firstName,
        lastname:lastName,
        totalprice:totalPrice,
        depositpaid:true,
        bookingdates:
        {
            checkin:checkinDate,
            checkout:checkOutDate
        },
        addditionalneeds:'super bowls'
    };
    const response=await request.post("https://restful-booker.herokuapp.com/booking",
        {
            data:bookingPayload,
        }
    );
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    console.log('Response Body:', responseBody);
    expect(responseBody.booking.firstname).toBe(bookingPayload.firstname);
    expect(responseBody.booking.lastname).toBe(bookingPayload.lastname);
    expect(responseBody.booking.totalprice).toBe(bookingPayload.totalprice);
    expect(responseBody.booking.depositpaid).toBe(bookingPayload.depositpaid);
    expect(responseBody.booking.bookingdates.checkin).toBe(bookingPayload.bookingdates.checkin);

    expect(responseBody.booking.bookingdates.checkout).toBe(bookingPayload.bookingdates.checkout);

    expect(responseBody.booking.additionalneeds).toBe(bookingPayload.additionalneeds);

});
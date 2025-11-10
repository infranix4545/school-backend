const { pickup_modal } = require("../Modals/pickUp_schema");
const { routes_modal } = require("../Modals/routes_schema");
const { staff_modal } = require("../Modals/staff_modal");
const { transport_modal } = require("../Modals/transport_schema");

const create_pickups_func = (new_conn, req, res) => {
  const { location_name, distance } = req.body;
  const pickup_schema = new_conn.define("pickups_table", pickup_modal);
  pickup_schema
    .create({
      location_name,
      distance,
    })
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
    });
};

const update_pickups_func = (new_conn, req, res) => {
  const { id, location_name, distance } = req.body;
  const pickup_schema = new_conn.define("pickups_table", pickup_modal);
  pickup_schema
    .update(
      {
        location_name,
        distance,
      },
      {
        where: {
          id,
        },
      }
    )
    .then((response) => {
      return res.send({ response });
    })
    .catch((err) => {
      console.log(err);
    });
};

const delete_pickups_func = (new_conn, req, res) => {
  const { id } = req.body;
  const pickup_schema = new_conn.define("pickups_table", pickup_modal);
  pickup_schema
    .destroy({
      where: {
        id,
      },
    })
    .then((response) => {
      return res.send({ response });
    })
    .catch((err) => {
      console.log(err);
    });
};

const get_pickups_func = (new_conn, req, res) => {
  // const { vehicle_num } = req.body;
  const pickup_schema = new_conn.define("pickups_table", pickup_modal);
  pickup_schema
    .findAll({
      where: {
        deleted: false,
      },
      order: new_conn.literal("id DESC"),
    })
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
    });
};

const create_transports_func = (new_conn, req, res) => {
  const { transport_type, vehicle_num, driver, conductor, gps_id, capacity } =
    req.body;
  const transport_schema = new_conn.define("transports_table", transport_modal);
  transport_schema
    .create({
      transport_type,
      vehicle_num,
      driver,
      conductor,
      gps_id,
      capacity,
    })
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
    });
};

const update_transports_func = (new_conn, req, res) => {
  const {
    id,
    transport_type,
    vehicle_num,
    driver,
    conductor,
    gps_id,
    capacity,
  } = req.body;
  const transport_schema = new_conn.define("transports_table", transport_modal);
  transport_schema
    .update(
      {
        transport_type,
        vehicle_num,
        driver,
        conductor,
        gps_id,
        capacity,
      },
      {
        where: {
          id,
        },
      }
    )
    .then((response) => {
      return res.send({ response });
    })
    .catch((err) => {
      console.log(err);
    });
};

const delete_transports_func = (new_conn, req, res) => {
  const { id } = req.body;
  const transport_schema = new_conn.define("transports_table", transport_modal);
  transport_schema
    .destroy({
      where: {
        id,
      },
    })
    .then((response) => {
      return res.send({ response });
    })
    .catch((err) => {
      console.log(err);
    });
};

const get_transports_func = (new_conn, req, res) => {
  const { transport_type } = req.body;
  const transport_schema = new_conn.define("transports_table", transport_modal);
  const staff_schema = new_conn.define("staff", staff_modal);
  transport_schema.belongsTo(staff_schema, { foreignKey: "driver" });
  const transport_type_where = transport_type ? { transport_type } : {};
  transport_schema
    .findAll({
      where: {
        deleted: false,
        ...transport_type_where,
      },
      order: new_conn.literal("id DESC"),
      include: [
        {
          model: staff_schema,
          attributes: ["name"], // Assuming 'name' is the column for staff name in staff_schema
        },
      ],
    })
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
      return res
        .status(500)
        .send({ error: "An error occurred while fetching transports" });
    });
};

const create_routes_func = (new_conn, req, res) => {
  const { vehicle_id, pickup_id, two_way_fare, one_way_fare } = req.body;
  const routes_schema = new_conn.define("routes_table", routes_modal);
  routes_schema
    .create({
      vehicle_id,
      pickup_id,
      two_way_fare,
      one_way_fare,
    })
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
    });
};

const update_routes_func = (new_conn, req, res) => {
  const { id, pickup_id, two_way_fare, one_way_fare } = req.body;
  const routes_schema = new_conn.define("routes_table", routes_modal);
  routes_schema
    .update(
      {
        pickup_id,
        two_way_fare,
        one_way_fare,
      },
      {
        where: {
          id,
        },
      }
    )
    .then((response) => {
      return res.send({ response });
    })
    .catch((err) => {
      console.log(err);
    });
};

const delete_routes_func = (new_conn, req, res) => {
  const { id } = req.body;
  const routes_schema = new_conn.define("routes_table", routes_modal);
  routes_schema
    .destroy({
      where: {
        id,
      },
    })
    .then((response) => {
      return res.send({ response });
    })
    .catch((err) => {
      console.log(err);
    });
};
const get_routes_func = (new_conn, req, res) => {
  const { transport_type } = req.body;
  const routes_schema = new_conn.define("routes_table", routes_modal);
  const transport_schema = new_conn.define("transports_table", transport_modal);
  const pickup_schema = new_conn.define("pickups_table", pickup_modal);
  const staff_schema = new_conn.define("staff", staff_modal);

  // Define associations
  transport_schema.belongsTo(staff_schema, { foreignKey: "driver" });
  routes_schema.belongsTo(transport_schema, { foreignKey: "vehicle_id" });
  routes_schema.belongsTo(pickup_schema, { foreignKey: "pickup_id" });

  // Construct where condition based on transport_type
  const transport_type_where = transport_type ? { transport_type } : {};

  // Query the routes_schema with associations
  routes_schema
    .findAll({
      where: {
        deleted: false,
        ...transport_type_where,
      },
      include: [
        {
          model: transport_schema,
          include: [
            {
              model: staff_schema,
              attributes: ["name"],
            },
          ],
        },
        {
          model: pickup_schema,
        },
      ],
      attributes: [
        "id",
        "vehicle_id",
        "pickup_id",
        "two_way_fare",
        "one_way_fare",
        "deleted",
        [
          new_conn.literal(
            "(SELECT COUNT(id) FROM student_transports WHERE vehicle_id = transports_table.id)"
          ),
          "seats_taken",
        ],
      ],
      order: new_conn.literal("id DESC"),
    })
    .then((response) => {
      return res.send(response);
    })
    .catch((err) => {
      console.log(err);
      return res
        .status(500)
        .send({ error: "An error occurred while fetching data" });
    });
};

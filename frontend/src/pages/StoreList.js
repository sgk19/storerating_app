import { useEffect, useState } from "react";
import API from "../services/api";

function StoreList() {

  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState("");

  const fetchStores = async () => {

    const res = await API.get(
      `/stores?search=${search}`
    );

    setStores(res.data);
  };

  useEffect(() => {
    fetchStores();
  }, [search]);

  const submitRating = async (
    storeId,
    rating
  ) => {

    await API.post(
      "/stores/rate",
      {
        storeId,
        rating
      }
    );

    fetchStores();
  };

  return (
    <div>

      <h2>All Stores</h2>

      <input
        type="text"
        placeholder="Search by name or address"
        value={search}
        onChange={(e)=>
          setSearch(e.target.value)
        }
      />

      <br /><br />

      {
        stores.map((store)=>(
          <div
            key={store.id}
            style={{
              border:"1px solid gray",
              padding:"10px",
              marginBottom:"10px"
            }}
          >

            <h3>{store.name}</h3>

            <p>
              Address:
              {store.address}
            </p>

            <p>
              Overall Rating:
              {store.overall_rating || 0}
            </p>

            <p>
              Your Rating:
              {store.user_rating || "Not Rated"}
            </p>

            <select
              value={store.user_rating || ""}
              onChange={(e)=>
                submitRating(
                  store.id,
                  e.target.value
                )
              }
            >

              <option value="">
                Select Rating
              </option>

              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>

            </select>

          </div>
        ))
      }

    </div>
  );
}

export default StoreList;